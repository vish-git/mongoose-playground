# MongoDB `$group` Accumulator Operators

Inside a `$group` stage, the most common accumulator operators are:

```js
{
  $group: {
    _id: "$field",
    someValue: { OPERATOR: ... }
  }
}
```

## 1. `$sum`

### Count Documents

```js
{
  $group: {
    _id: "$borough",
    total: {
      $sum: 1
    }
  }
}
```

Equivalent SQL:

```sql
COUNT(*)
```

### Sum a Field

```js
{
  $group: {
    _id: "$borough",
    totalScore: {
      $sum: "$grades.score"
    }
  }
}
```

Equivalent SQL:

```sql
SUM(score)
```

## 2. `$avg`

```js
{
  $group: {
    _id: "$borough",
    avgScore: {
      $avg: "$grades.score"
    }
  }
}
```

Equivalent SQL:

```sql
AVG(score)
```

## 3. `$max`

```js
{
  $group: {
    _id: "$borough",
    maxScore: {
      $max: "$grades.score"
    }
  }
}
```

Equivalent SQL:

```sql
MAX(score)
```

## 4. `$min`

```js
{
  $group: {
    _id: "$borough",
    minScore: {
      $min: "$grades.score"
    }
  }
}
```

Equivalent SQL:

```sql
MIN(score)
```

## 5. `$first`

```js
{
  $group: {
    _id: "$borough",
    firstRestaurant: {
      $first: "$name"
    }
  }
}
```

Usually used after a `$sort`.

## 6. `$last`

```js
{
  $group: {
    _id: "$borough",
    lastRestaurant: {
      $last: "$name"
    }
  }
}
```

## 7. `$push`

```js
{
  $group: {
    _id: "$borough",
    restaurants: {
      $push: "$name"
    }
  }
}
```

## 8. `$addToSet`

```js
{
  $group: {
    _id: "$borough",
    cuisines: {
      $addToSet: "$cuisine"
    }
  }
}
```

Removes duplicates.

# Common Interview Examples

## Count Restaurants by Borough

```js
{
  $group: {
    _id: "$borough",
    count: {
      $sum: 1
    }
  }
}
```

## Average Score by Borough

```js
{
  $group: {
    _id: "$borough",
    avgScore: {
      $avg: "$grades.score"
    }
  }
}
```

## Highest Score by Cuisine

```js
{
  $group: {
    _id: "$cuisine",
    maxScore: {
      $max: "$grades.score"
    }
  }
}
```

## List All Restaurant Names by Borough

```js
{
  $group: {
    _id: "$borough",
    restaurants: {
      $push: "$name"
    }
  }
}
```

## Unique Cuisines in Each Borough

```js
{
  $group: {
    _id: "$borough",
    cuisines: {
      $addToSet: "$cuisine"
    }
  }
}
```

# Group Operators summary

- `$sum`
- `$avg`
- `$min`
- `$max`
- `$first`
- `$last`
- `$push`
- `$addToSet`
