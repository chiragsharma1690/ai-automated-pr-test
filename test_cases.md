# Unit Test Plan for KAN-1

## Scenarios

### Positive Cases
1. **Test successful login**
   - Description: Verify that a user can successfully log in with valid credentials.
   - Steps:
     1. Provide correct email and password.
     2. Check if `isAuthenticated` is set to true.
     3. Check if `user` contains the provided email.

2. **Test successful logout**
   - Description: Verify that a user can successfully log out.
   - Steps:
     1. Call the `logout` function.
     2. Check if `isAuthenticated` is set to false.
     3. Check if `user` is null.

### Negative Cases
1. **Test login with invalid credentials**
   - Description: Verify that a user cannot log in with incorrect credentials.
   - Steps:
     1. Provide incorrect email or password.
     2. Check if an error is thrown.
     3. Check if `isAuthenticated` remains false.

### Edge Cases
1. **Test login with empty fields**
   - Description: Verify that a user cannot log in with empty email and password fields.
   - Steps:
     1. Provide empty email and password.
     2. Check if an error is thrown.
     3. Check if `isAuthenticated` remains false.

2. **Test logout when not authenticated**
   - Description: Verify that a user can log out even if they are not currently authenticated.
   - Steps:
     1. Call the `logout` function without being logged in.
     2. Check if `isAuthenticated` is set to false.
     3. Check if `user` is null.
