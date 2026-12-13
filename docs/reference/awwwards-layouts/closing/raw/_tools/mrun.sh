#!/bin/bash
# targeted measurements for the closing lane, one at a time
cd /home/siddhant/Desktop/greenlinebond/docs/reference/awwwards-layouts/closing/raw
M=_tools/measure.mjs
timeout 900 node $M https://www.sharplink.com/ _measure/sharplink --only --tag sel --sel "footer" --at 99999 2>&1 | grep -v "err\]" | head -5
timeout 900 node $M https://www.nfinitenano.com/ _measure/nfinite --only --tag sel --no-shots --sel "text=Our News@600||text=Subscribe to learn@400||footer" 2>&1 | grep -v "err\]" | head -6
timeout 900 node $M https://opportunity.waltonfamilyfoundation.org/ _measure/where-opportunity --only --tag sel --no-shots --sel "footer||text=Explore related@400" 2>&1 | grep -v "err\]" | head -6
timeout 900 node $M https://enerblock.net/en/ _measure/enerblock --only --tag sel --no-shots --sel "text=Build with an industrialized@600||footer" 2>&1 | grep -v "err\]" | head -6
echo MRUNDONE
