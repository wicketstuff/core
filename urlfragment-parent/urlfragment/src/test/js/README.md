## To run tests
`mvn clean test -Pjs-test`

## To check with Browser
```
mvn clean test -Pjs-test
cd target/test-classes
node_modules/.bin/grunt connect:server:keepalive
```

Open `http://localhost:38887/src/all.html` in Browser
