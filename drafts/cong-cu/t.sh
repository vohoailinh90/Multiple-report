cd /home/user/Multiple-report
ls tests/test_*.py | xargs -n1 basename | sed 's/.py//' | xargs -P3 -I{} sh -c 'o=$(python3 -m unittest discover -s tests -p "{}.py" 2>&1); r=$?; echo "{} exit=$r $(echo "$o"|tail -1)"; [ $r = 0 ] || echo "$o"|tail -25'
