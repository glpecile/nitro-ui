# Reproduce the review experiment

The reviewer ran the same files and commands against base `3cb76308541e0ff621db7cb95c15f9bd9ba5d631` and head `67440fe7edaf2b9d51a6f2a06a36f7341fb16679`.
In a disposable checkout with the same toolchain as the [test jobs](https://github.com/margelo/nitro-ui/actions/runs/52249192098), run:

```sh
git worktree add --detach ../test-head 67440fe7edaf2b9d51a6f2a06a36f7341fb16679
python3 experiment.py experiment.json ../test-head 67440fe7edaf2b9d51a6f2a06a36f7341fb16679 fface08476c9a64bd8a7fab8dcc0a09adc2829cc703bf3472ef14d04a8367c0a head.json
git worktree add --detach ../test-base 3cb76308541e0ff621db7cb95c15f9bd9ba5d631
python3 experiment.py experiment.json ../test-base 3cb76308541e0ff621db7cb95c15f9bd9ba5d631 fface08476c9a64bd8a7fab8dcc0a09adc2829cc703bf3472ef14d04a8367c0a base.json
```
