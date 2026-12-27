# Reproduce the review experiment

The reviewer ran the same files and commands against base `3cb76308541e0ff621db7cb95c15f9bd9ba5d631` and head `cf9b940480baae95a250f0c1c37cc51c973d10b2`.
In a disposable checkout with the same toolchain as the [test jobs](https://github.com/margelo/nitro-ui/actions/runs/52163055154), run:

```sh
git worktree add --detach ../test-head cf9b940480baae95a250f0c1c37cc51c973d10b2
python3 experiment.py experiment.json ../test-head cf9b940480baae95a250f0c1c37cc51c973d10b2 a8329a3e0620cafbf14fa794211187940d4044f58edd4cbe7f0504e3ca4c1bb9 head.json
git worktree add --detach ../test-base 3cb76308541e0ff621db7cb95c15f9bd9ba5d631
python3 experiment.py experiment.json ../test-base 3cb76308541e0ff621db7cb95c15f9bd9ba5d631 a8329a3e0620cafbf14fa794211187940d4044f58edd4cbe7f0504e3ca4c1bb9 base.json
```
