const { joinWaitlist } = require('../js/waitlist');

test('waitlist normalizes addresses without mutating input', function () {
  const input = ['first@example.com'];
  const result = joinWaitlist(input, '  SECOND@Example.COM  ');
  assertEq(result[1], 'second@example.com');
  assertEq(input.length, 1);
  assertEq(result === input, false);
});
test('waitlist rejects invalid and duplicate addresses with a new array', function () {
  const input = ['first@example.com'];
  ['invalid', 'first@example', 'FIRST@example.com', '', null].forEach(function (email) {
    const result = joinWaitlist(input, email);
    assertEq(result.length, 1);
    assertEq(result[0], input[0]);
    assertEq(result === input, false);
  });
});
