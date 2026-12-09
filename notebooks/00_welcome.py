# ---
# jupyter:
#   jupytext:
#     text_representation:
#       extension: .py
#       format_name: percent
#       format_version: '1.3'
#       jupytext_version: 1.19.8
#   kernelspec:
#     display_name: Python 3 (ipykernel)
#     language: python
#     name: python3
# ---

# %% [markdown]
# # Welcome
#
# This notebook is paired with a `.py` file through jupytext, so diffs stay readable.
# Edit either one and the other follows.
#
# ## Marks
#
# Wrap text in ==two equals== for a yellow mark, ++two pluses++ for a green one and
# --two dashes-- for white on red. Select a word and type `=`, `+` or `-` to wrap it, and type
# it again for the double marker. Select a word and press **Ctrl+B** or *Ctrl+I* for bold and
# italic, or type a backtick to turn it into `code`.
#
# > [!tip] Callouts
# > A quote that starts with a bracketed type becomes a callout. Try `note`, `warning`,
# > `question`, `danger` and `example`, or type `/warning` and press Tab.
#
# > [!warning] Marks live in the display only
# > The saved `.ipynb` keeps the plain `==` markers, so diffs and other viewers stay readable.
#
# -> A paragraph written between arrows is centered. <-

# %%
from my_project import greet

greet("lab")

# %%
import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 2 * np.pi, 200)
plt.plot(x, np.sin(x))
plt.show()
