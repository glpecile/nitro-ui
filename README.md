# Reproduce the review experiment

The reviewer ran the same files and commands against base `3cb76308541e0ff621db7cb95c15f9bd9ba5d631` and head `cf9b940480baae95a250f0c1c37cc51c973d10b2`.
In a disposable checkout with the same toolchain as the [test jobs](https://github.com/margelo/nitro-ui/actions/runs/52165040743), run:

```sh
git worktree add --detach ../test-head cf9b940480baae95a250f0c1c37cc51c973d10b2
python3 experiment.py experiment.json ../test-head cf9b940480baae95a250f0c1c37cc51c973d10b2 e657f55dd790ffe60cf7060fbdc82514292c2ed4c933aae940c03e978245b79c head.json
git worktree add --detach ../test-base 3cb76308541e0ff621db7cb95c15f9bd9ba5d631
python3 experiment.py experiment.json ../test-base 3cb76308541e0ff621db7cb95c15f9bd9ba5d631 e657f55dd790ffe60cf7060fbdc82514292c2ed4c933aae940c03e978245b79c base.json
```
