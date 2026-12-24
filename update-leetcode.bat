@echo off
cd /d "%~dp0"
echo Fetching LeetCode stats...
node tools/leetcode.js
git add content/leetcode.js
git commit -m "Update LeetCode stats"
git push origin main
echo Done. The site updates in a minute or two.
pause
