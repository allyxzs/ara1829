.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1829 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1829 demo

grafico:
	./bin/ara1829 grafico > assets/grafico.svg

serve:
	./bin/ara1829 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1829 grafico > /tmp/ara1829-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1829-grafico-check.svg
	./bin/ara1829 demo > /dev/null
	./bin/ara1829 calculate exemplo/pass.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
