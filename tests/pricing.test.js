const { calcTotal, maxTickets } = require('../js/pricing');

test('two tickets cost 724', function () { assertEq(calcTotal(2), 724); });
test('one ticket costs 362', function () { assertEq(calcTotal(1), 362); });
test('regular customers may buy up to 8', function () { assertEq(maxTickets(), 8); });

test('members receive a discount without discounting service fees', function () { assertEq(calcTotal(2, true), 584); });
test('members may buy up to 6', function () { assertEq(maxTickets(true), 6); });
test('member limit is inclusive', function () { assertEq(calcTotal(6, true), 1752); });
test('regular limit is inclusive', function () { assertEq(calcTotal(8, false), 2896); });
test('invalid quantities are rejected', function () {
  [0, -1, 9, 1.5, NaN, Infinity].forEach(function (qty) { assertEq(calcTotal(qty, false), null); });
  assertEq(calcTotal(7, true), null);
});
