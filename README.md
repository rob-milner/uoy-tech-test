# uoy-tech-test

Technical test for University of York interview

This code will parse a relative-time string and output an adjusted date.

A string is of the format: <modifier><operator><time-unit>.

### Modifiers

| Modifier | Name | Description         |
| -------- | ---- | ------------------- |
| now()    | Now  | The time now in UTC |

### Operators

| Operator | Name  | Description                         |
| -------- | ----- | ----------------------------------- |
| +        | Plus  | Add the offset to the date modifier |
| -        | Minus | Add the offset to the date modifier |

### Time Units

| Unit | Name   |
| ---- | ------ |
| s    | Second |
| m    | Minute |
| h    | Hour   |
| d    | Day    |
| mon  | Month  |
| y    | Year   |

### Examples

Assuming “now()” returns a date and time of “2025-01-08T09:00:00Z”

| String        | Expected Date           | Description                   |
| ------------- | ----------------------- | ----------------------------- |
| now()+1d      | 2025-01-09T09:00:00.00Z | Now plus 1 day                |
| now()+8d      | 2025-01-16T09:00:00.00Z | Now plus 8 days               |
| now()+10d+12h | 2025-01-18T21:00:00.00Z | Now plus 10 days and 12 hours |
| now()-2d+12h  | 2025-01-06T21:00:00.00Z | Now minus 2 days and 12 hours |

## Running the tests

The code is verified through tests. To run the tests, ensure you have a recent version of node that includes the test runner and native typescript support (e.g. v24.11.1). Then you can run `npm run test` from the root directory.
