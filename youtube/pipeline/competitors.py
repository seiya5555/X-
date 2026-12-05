"""競合・参考チャンネル抽出(アウトライヤー・スコア算出)。

アウトライヤー・スコア = 動画の再生数 / チャンネル登録者数。
登録者が少ないのに再生が大きい動画 = 題材が当たった証拠 → 企画候補。

使い方:
    export ANYAPI_KEY=...            # AnyAPI のキー(必須)
    export ANYAPI_BASE_URL=...       # AnyAPI の REST ベースURL(必須。未確認のため既定値なし)
    python youtube/pipeline/competitors.py "シンギュラリティ AI" "統計 データ 解説" --top 20

注意:
- AnyAPI の REST 仕様(パス /v1/run/<sku>、max_cost_usd をクエリで渡す)は
  カタログ記載に基づく。実キーでの動作確認は未実施。
- 料金は1回あたり $0.0002〜0.0005 程度(カタログ値)。--max-cost で1回の上限を指定。
- 他者動画の取得結果は企画の分析用。台本・映像の転載はしない(docs/youtube-policy-and-competitors.md)。
"""

import argparse
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

STATE_FILE = Path(__file__).resolve().parent.parent / "state" / "competitors.json"


def run_api(sku: str, payload: dict, max_cost: float) -> dict:
    key = os.environ.get("ANYAPI_KEY")
    base = os.environ.get("ANYAPI_BASE_URL")
    if not key or not base:
        sys.exit("ANYAPI_KEY と ANYAPI_BASE_URL を環境変数で指定してください。")
    url = f"{base.rstrip('/')}/v1/run/{sku}?" + urllib.parse.urlencode(
        {"max_cost_usd": max_cost}
    )
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode(),
        headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f"{sku} 失敗: HTTP {e.code} {e.read().decode(errors='ignore')[:200]}")


def search_videos(query: str, max_cost: float) -> list[dict]:
    res = run_api(
        "youtube.search",
        {"query": query, "uploadDate": "this_month", "sortBy": "popular"},
        max_cost,
    )
    return (res.get("data") or {}).get("videos", [])


def channel_stats(channel_id: str, max_cost: float) -> dict:
    res = run_api("youtube.channel", {"channelId": channel_id}, max_cost)
    return res.get("data") or {}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("queries", nargs="+")
    ap.add_argument("--top", type=int, default=20)
    ap.add_argument("--max-cost", type=float, default=0.01, help="1リクエストの上限(USD)")
    ap.add_argument("--exclude", nargs="*", default=[], help="除外する channelId")
    args = ap.parse_args()

    videos: dict[str, dict] = {}
    for q in args.queries:
        for v in search_videos(q, args.max_cost):
            if v.get("authorId") not in args.exclude:
                videos[v["id"]] = {**v, "query": q}

    stats: dict[str, dict] = {}
    for cid in {v["authorId"] for v in videos.values() if v.get("authorId")}:
        stats[cid] = channel_stats(cid, args.max_cost)

    rows = []
    for v in videos.values():
        s = stats.get(v.get("authorId"), {})
        subs = s.get("subscribers") or 0
        views = v.get("views") or 0
        rows.append(
            {
                "video_id": v["id"],
                "title": v.get("title"),
                "channel": v.get("channel"),
                "channel_id": v.get("authorId"),
                "views": views,
                "subscribers": subs,
                "channel_videos": s.get("videos"),
                "length": v.get("lengthText"),
                "published": v.get("publishedTime"),
                "outlier_score": round(views / subs, 1) if subs else None,
                "query": v["query"],
            }
        )
    rows.sort(key=lambda r: r["outlier_score"] or 0, reverse=True)

    STATE_FILE.parent.mkdir(parents=True, exist_ok=True)
    STATE_FILE.write_text(
        json.dumps(
            {"updated_at": datetime.now(timezone.utc).isoformat(), "rows": rows},
            ensure_ascii=False,
            indent=2,
        )
    )
    for r in rows[: args.top]:
        print(
            f"{r['outlier_score']!s:>7}x  {r['views']:>9,}再生 / {r['subscribers']:>7,}人  "
            f"{r['channel']} | {r['title'][:40]}"
        )


if __name__ == "__main__":
    main()
