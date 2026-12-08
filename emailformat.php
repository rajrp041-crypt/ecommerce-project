<?php
function createOrderEmail($order){
    
    if($order["delivery"] === "nextday"){
        $delivery = "Next Day Delivery";
    }
    else{
        $delivery = "Standard Delivery (3-5 Business days)";
    }
    ob_start();
?>


<html>
    <head>
        <style>
            <?php echo file_get_contents(__DIR__. "/../confirmation.css"); ?>

            .confirmationlayout{
                display: block;
            }
            .ordersummary{
                position: static;
            }
            .orderitem{
                display:block;
            }
        </style>
    </head>
    <body>
        <header>
            <h1>My Ecom Website</h1>
        </header>
        <div class = "confirmationtitle">
            <h2 id = "confirmationMessage">Order Confirmed</h2>
            <p id = "thankyou"> A new order has been placed</p>
            <p id = "ordernumber">
                Order Number: <?= htmlspecialchars($order["orderNumber"]) ?>
            </p>
        </div>

        <main class = "confirmationlayout" id = "confirmationlayout">
            <section class = "confirmationdetails">
                <div class = "confirmationsection">
                    <h2>Customer Information</h2>
                    <hr>
                    <p id="customername">
                        <?= htmlspecialchars($order["firstName"] . " " . $order["lastName"]) ?>
                    </p>
                    <p id="email"><?=htmlspecialchars($order["email"]) ?></p>
                    <p id="phone"><?=htmlspecialchars($order["phone"]) ?></p>
                </div>

                <div class = "confirmationsection">
                    <h2>Shipping Address</h2>
                    <hr>
                    <p id="address"><?=htmlspecialchars($order["address"]) ?></p>
                    <p id="apartment"><?=htmlspecialchars($order["apartment"] ?? "")?></p>
                    <p id="citystatezip"><?=htmlspecialchars($order["city"] . "," . $order["state"] . " " . $order["zip"]) ?></p>
                </div>

                <div class = "confirmationsection">
                    <h2>Delivery Method</h2>
                    <p id="delivery"><?= $delivery ?></p>
                </div>

            </section>
        </main>
        <div class = "confirmationbutton">
            <a class = "continuebutton" href = "http://localhost:8000/confirmation.html">
                View Full Order Details
            </a>
        </div>
    </body>
</html>

<?php
    return ob_get_clean();
}
?>