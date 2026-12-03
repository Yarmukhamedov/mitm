var obj = JSON.parse($response.body);
obj = 
{
  "request_date_ms" : 1789764289884,
  "request_date" : "2026-09-18T20:44:49Z",
  "subscriber" : {
    "non_subscriptions" : {

    },
    "first_seen" : "2026-09-18T20:39:57Z",
    "original_application_version" : "18",
    "other_purchases" : {

    },
    "management_url" : "https://apps.apple.com/account/subscriptions",
    "subscriptions" : {
      "lode_premium_yearly" : {
        "original_purchase_date" : "2026-09-18T20:44:43Z",
        "expires_date" : "2099-09-21T20:44:43Z",
        "is_sandbox" : false,
        "refunded_at" : null,
        "store_transaction_id" : "90003473236081",
        "unsubscribe_detected_at" : null,
        "grace_period_expires_date" : null,
        "period_type" : "normal",
        "price" : {
          "amount" : 0,
          "currency" : "USD"
        },
        "purchase_date" : "2026-09-18T20:44:43Z",
        "display_name" : "Yearly Premium",
        "billing_issues_detected_at" : null,
        "ownership_type" : "PURCHASED",
        "store" : "app_store",
        "auto_resume_date" : null
      }
    },
    "entitlements" : {

    },
    "original_purchase_date" : "2026-09-18T20:39:57Z",
    "original_app_user_id" : "$RCAnonymousID:d1bca6dbb7d5459086137a6bda0c3610",
    "last_seen" : "2026-09-18T20:40:19Z"
  }
}
$done({body: JSON.stringify(obj)});
