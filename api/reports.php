<?php
require_once 'config.php';

$user = getAuthUser();
if (!$user) {
    http_response_code(401);
    exit;
}
$user_id = $user['user_id'];

// Get totals by category
$stmt = $pdo->prepare("
    SELECT c.name, SUM(t.amount) as total 
    FROM transactions t 
    JOIN categories c ON t.category_id = c.id 
    WHERE t.user_id = ? AND t.type = 'expense' 
    GROUP BY c.name
");
$stmt->execute([$user_id]);
$expenses_by_category = $stmt->fetchAll(PDO::FETCH_ASSOC);

// Get monthly totals
$stmt = $pdo->prepare("
    SELECT DATE_FORMAT(date, '%Y-%m') as month, SUM(amount) as total 
    FROM transactions 
    WHERE user_id = ? AND type = 'expense' 
    GROUP BY month 
    ORDER BY month DESC LIMIT 6
");
$stmt->execute([$user_id]);
$monthly_expenses = $stmt->fetchAll(PDO::FETCH_ASSOC);

// Get Income vs Expense
$stmt = $pdo->prepare("SELECT type, SUM(amount) as total FROM transactions WHERE user_id = ? GROUP BY type");
$stmt->execute([$user_id]);
$totals = $stmt->fetchAll(PDO::FETCH_KEY_PAIR);

echo json_encode([
    "expenses_by_category" => $expenses_by_category,
    "monthly_expenses" => $monthly_expenses,
    "totals" => $totals
]);
?>