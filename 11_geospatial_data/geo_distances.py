# -*- coding: utf-8 -*-
"""
Created on Tue Jul 12 09:59:14 2022

@author: Daniel
"""

from math import cos, sin, sqrt
from numpy.linalg import norm

R = 6378

Stuttgart = [48.7784485, 9.1800132 ]

cities = {
    "Hyderabad" : [17.360589, 78.4740613],
    "Berlin"    : [52.5170365, 13.3888599],
    "Sydney"    : [-33.768528, 150.9568559523945],
    "Nuuk"      : [64.175029, -51.7355386]
}

def get_coords(city):
    latitude = city[0]
    longitude = city[1]
    x = R * cos(latitude) * cos(longitude)
    y = R * cos(latitude) * sin(longitude)
    z = R * sin(latitude)
    return x,y,z

coordinates = {}
coordinates = {
    "Stuttgart" : get_coords(Stuttgart),
    }

for city in cities.keys():
    coordinates[city] = get_coords(cities[city])
    print(city, coordinates[city])
    
print(coordinates)

distances = {}
for city in cities.keys():
    s = coordinates["Stuttgart"]
    xyz = coordinates[city]
    v = ( s[0] - xyz[0], s[1]-xyz[1], s[2]-xyz[2] )
    print(sqrt(v[0]**2 + v[1]**2 + v[2]**2))
    distances[city] = norm(v)
    
print(distances)


"""
S H :  7.058,52 km 
S B : 510
S S : 16.489,44 km
S N : 3.920,04 km
"""
