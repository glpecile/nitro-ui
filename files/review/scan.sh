#!/usr/bin/env bash
set -u
mkdir -p "$EVIDENCE_DIR"
echo '== nitro-ui.cmake files =='
find node_modules apps packages -path '*/android/nitro-ui.cmake' -not -path '*/.git/*' 2>/dev/null | sort -u | tee "$EVIDENCE_DIR/cmakefiles.txt"
for f in $(cat "$EVIDENCE_DIR/cmakefiles.txt"); do
  echo "== $f"
  grep -nE 'add_library|add_subdirectory|include\(|ExternalProject|FetchContent' "$f" | head -40
done
echo '== quick-crypto package dirs =='
find node_modules -maxdepth 3 -type d -name 'react-native-quick-crypto' 2>/dev/null
for d in $(find node_modules -maxdepth 3 -type d -name 'react-native-quick-crypto' 2>/dev/null); do
  echo "-- $d/package.json nitro fields"
  grep -nE '"version"|nitroUI|androidLibrary' "$d/package.json" | head
  ls "$d/android" 2>/dev/null
  for c in $(find "$d/android" -maxdepth 2 -name '*.cmake' -o -maxdepth 2 -name 'CMakeLists.txt' 2>/dev/null); do echo "--- $c"; grep -nE 'add_library|add_subdirectory|include\(' "$c" | head -40; done
  find "$d" -name 'nitro.json' -maxdepth 2 -exec cat {} \;
done
echo '== example modules nitro.json androidLibrary =='
find apps/example/Modules packages -maxdepth 3 -name nitro.json -not -path '*/node_modules/*' -exec grep -H -A3 'android' {} \; 2>/dev/null | grep -iE 'androidCxxLibName|androidNamespace|nitro.json' | head -60
