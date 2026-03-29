# Guess The Number:

import random

target = random.randint(1, 100)

while True:
     userChoice = input("Guess the target or Quit the Game : ")
     if(userChoice == "Quit"):
          break

     userChoice = int(userChoice)
     if(userChoice == target):
          print("Congratulations : You Guess the correct Number!!")
          break
     elif(userChoice < target):
          print("Try Again! Your Number was too small. Please Take a bigger Number")
     else:
          print("Try Again! Your Number was too big. Please Take a smaller Number")

print("------GAME OVER------")