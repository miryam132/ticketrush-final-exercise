# Refund review

Do not merge this branch yet.

`calcRefund` in `js/refund.js` refunds 90% of both the ticket price and the service fee. The stated policy refunds 90% of the ticket price only; service fees must not be refunded. One ticket incorrectly returns 325.8 instead of 315, and two return 651.6 instead of 630. The formula should be `qty * TICKET_PRICE * REFUND_RATE`.

Validation: `node tests/run.js` reports 3 passed and 4 failed. Two failures are the refund examples above. The other two are the pre-existing price-formatting bug inherited from this branch's base and are unrelated to Noa's refund changes.

Reviewed in a separate worktree on `review/noa-refund`, based on `origin/noa/refund`. No refund code was changed or merged into main.
