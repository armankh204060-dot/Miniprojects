# Random Password 

# import random
# import string

# pass_len = 10
# charValues = string.ascii_letters + string.digits + string.punctuation

# password = ""
# for i in range(pass_len):
#      password += random.choice(charValues)

# print("Your random password is:", password)


###  Random Password  By list comprehsion

# import random
# import string

# pass_len = 10
# charValues = string.ascii_letters + string.digits + string.punctuation

# password = "".join([random.choice(charValues) for i in range(pass_len)])
# print("Your random password is:", password)


# Make a 6 digit random OTP :

import random
import string

pass_len = 6 # digit 
charValues = string.digits

password = "".join([random.choice(charValues) for i in range(pass_len)])
print("Your one time password(OTP) is:", password)