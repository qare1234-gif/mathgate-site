#!/usr/bin/env bash
# 기존 홈페이지 주소 8개(+ 새 사이트에서 합쳐진 주소 2개)가 301로 새 주소에 가는지 확인 (public/_redirects).
# 사용: bash scripts/check-redirects.sh https://mathgate.<계정>.workers.dev
set -u
BASE="${1:?사용: bash scripts/check-redirects.sh https://mathgate.<계정>.workers.dev}"
BASE="${BASE%/}"

# 기존 주소 | 퍼센트 인코딩 경로 | 기대하는 도착 경로
rows=(
  "/학원인사|/%ED%95%99%EC%9B%90%EC%9D%B8%EC%82%AC|/about/"
  "/초등부|/%EC%B4%88%EB%93%B1%EB%B6%80|/#courses"
  "/중등부|/%EC%A4%91%EB%93%B1%EB%B6%80|/#courses"
  "/고등부|/%EA%B3%A0%EB%93%B1%EB%B6%80|/#courses"
  "/수강후기|/%EC%88%98%EA%B0%95%ED%9B%84%EA%B8%B0|/reviews/"
  "/상담-및-위치|/%EC%83%81%EB%8B%B4-%EB%B0%8F-%EC%9C%84%EC%B9%98|/contact/"
  "/INTRO|/INTRO|/"
  "/Information|/Information|/Information/"
  "(새 사이트) /about/location|/about/location/|/contact/#location"
  "(새 사이트) /about/consult|/about/consult/|/contact/#consult"
)

echo "| 기존 주소 | 상태 | 도착 (Location) | 기대 | 결과 |"
echo "|---|---|---|---|---|"
fail=0
for row in "${rows[@]}"; do
  IFS='|' read -r label path want <<<"$row"
  headers=$(curl -s -o /dev/null -D - -m 15 "$BASE$path" | tr -d '\r')
  code=$(printf '%s\n' "$headers" | head -1 | cut -d' ' -f2)
  loc=$(printf '%s\n' "$headers" | grep -i '^location:' | head -1 | cut -d' ' -f2-)
  got=${loc#"$BASE"}   # 절대 주소로 오면 도메인 부분을 떼고 경로만 비교
  if [ "$code" = "301" ] && [ "$got" = "$want" ]; then ok="OK"; else ok="실패"; fail=1; fi
  echo "| \`$label\` | $code | \`${got:-없음}\` | \`$want\` | $ok |"
done

# 도착 페이지 자체가 열리는지 (200)
echo
for p in /about/ /reviews/ /contact/ / /Information/; do
  echo "- 도착 페이지 \`$p\`: $(curl -s -o /dev/null -m 15 -w '%{http_code}' "$BASE$p")"
done
exit $fail
