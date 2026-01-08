# -*- coding: utf-8 -*-
"""
Created on Tue Jul  5 13:32:05 2022

@author: Daniel Sperber
"""

import numpy as np
import pandas as pd

s1 = "uk opens doors to millions of hong kong citizens"
s2 = "china will no longer recognise british passport for hong kong residents"
s3 = "uk opens special visa route for hong kong residents to become citizens"
    
bags = [s.split() for s in (s1,s2,s3)]
words = sorted(set(w for words in bags for w in words)) # vector space


df = pd.DataFrame(index=words)
df[0] = 0
df[1] = 0
df[2] = 0
lengths = []
for i in range(3):
    bag = bags[i]
    for word in bag:
        df.loc[word, i] += 1
    lengths.append(np.linalg.norm(df[i]))

print(df)        

similarities = np.ones( (3,3))
for i in range(3):
    for j in range(i+1, 3):
        similarities[i,j] = similarities[j,i] = df[i].dot(df[j]) / (
                                                lengths[i]* lengths[j])
        
print(similarities)

"""
 [Sentence 1  2  3]
become     0  0  1
british    0  1  0
china      0  1  0
citizens   1  0  1
doors      1  0  0
for        0  1  1
hong       1  1  1
kong       1  1  1
longer     0  1  0
millions   1  0  0
no         0  1  0
of         1  0  0
opens      1  0  1
passport   0  1  0
recognise  0  1  0
residents  0  1  1
route      0  0  1
special    0  0  1
to         1  0  1
uk         1  0  1
visa       0  0  1
will       0  1  0

Cosine similarities
[[1.         0.20100756 0.57735027]
 [0.20100756 1.         0.34815531]
 [0.57735027 0.34815531 1.        ]]
"""
