import numpy as np
import pandas as pd
import re

N=50
re_spliter = re.compile(r"[.,]?\s|”|“|-|—|'") # rough tokenizer
# Alternatively use nltk

# Make bag of word model
words = {}

with open("document.txt", "r", encoding="utf8") as f:
    for line in map(re_spliter.split, map(str.lower, f)):
        for word in line:
            words.setdefault(word, 0)
            words[word] += 1
del words[""]
print(words)

# Load words to compare

doc_freq = pd.read_csv("document_frequencies.csv", index_col='term')

df = doc_freq.join(pd.Series(words, name="word frequency")) # Only looking at the json words
# df["document frequency"] = df.iloc[:,0].fillna(1) # when looking at all words
df["word frequency"] = df.iloc[:,1].fillna(0) # set non occuring words 0

# Calculate inverse term frequency
df["tfidf"] = df["word frequency"] * np.log(np.divide(50, df['document frequency']))
df.sort_values("tfidf", inplace=True, ascending=False)
print(df)

"""Output:
            document frequency  word frequency      tfidf
term                                                     
moscow                       7            10.0  19.661129
russia                       9             9.0  15.433186
navalny                      8             7.0  12.828070
police                      14             9.0  11.456691
rejected                     5             4.0   9.210340
arrested                    13             5.0   6.735368
arrests                      7             1.0   1.966113
have                        38             6.0   1.646621
on                          48            19.0   0.775618
statement                   24             1.0   0.733969
but                         34             1.0   0.385662
is                          47             6.0   0.371252
a                           50            27.0   0.000000
government                  31             0.0   0.000000
"""