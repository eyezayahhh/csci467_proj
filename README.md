> This project uses Vue, Express, and MySQL.

## Startup

> This project requires `mySQL`, `node`, and `npm` to run.

`setup.sh` is a small script used to setup the project application and test data. The script will create a database user for your local device to access and use the project database directly.

1. Run `setup.sh` from the project root (This will insert test data into the app, run without `--seed` for empty data):
```bash
./csci467_project/setup/setup.sh --seed
```
> You will be prompted to enter your MySQL password. This is to create a separate user from your `root` user to keep the project pointed at the correct database and user.

2. The script will check for dependencies, input the database schema, run the application, and open it in your default browser.

3. Use `Ctrl+C` to terminate the app.
4. To run the app again, go to the project root and run:
```bash
npm run dev
```
<br>

#### Logging In
Below are test associate accounts used to login and start the quote process:

|Name|Password|
|---|---|
|John Doe|`test`|
|Mary Beth|`test2`|

<br>

#### Accessing the Database

1. From the terminal, run:
```bash
mysql -u app -p
```
The password is: `devpassword`. From there you can access your local instance of the project's database directly.
```sql
SELECT * FROM Quotes;
```

<br>

#### Resetting Data
The project's data can be emptied and seeded again to be reset at any time.

To empty the project's data: 
```
./csci467_project/setup/setup.sh --reset
```

To seed the project with testing data:
```
../csci467_project/setup/setup.sh --seed
```
---