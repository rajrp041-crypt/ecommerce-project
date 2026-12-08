<?php

function sendOrderEmail($subject, $message){
    $apiKey = getenv("SENDGRID_API_KEY");
    $sender = getenv("SENDER_EMAIL");
    $owner = getenv("OWNER_EMAIL");

    $data = [
        "personalizations" => [["to" =>[["email"=>$owner]]]],
        "from" => ["email" => $sender],
        "subject" => $subject,
        "content" => [["type" => "text/html", "value" => $message]]
    ];
    $curl = curl_init("https://api.sendgrid.com/v3/mail/send");
    curl_setopt($curl,CURLOPT_POST, true);
    curl_setopt($curl,CURLOPT_RETURNTRANSFER, true);
    curl_setopt($curl,CURLOPT_HTTPHEADER, [
        "Authorization: Bearer " . $apiKey,
        "Content-Type: application/json"
    ]);
    curl_setopt($curl, CURLOPT_POSTFIELDS, json_encode($data));
    curl_setopt($curl, CURLOPT_TIMEOUT, 10);

    curl_exec($curl);

    $status = curl_getinfo($curl, CURLINFO_HTTP_CODE);

    curl_close($curl);

    return $status === 202;
}
?>