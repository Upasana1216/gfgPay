const BASE_URL = 'http://localhost:5001';

async function runTest() {
    console.log('--- Starting Expanded Verification ---');

    try {
        // 1. Register User A
        console.log('\n1. Registering User A...');
        const resA = await fetch(`${BASE_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: 'User A', email: 'userA_exp@example.com', password: 'password123' })
        });
        console.log('User A registered');

        // 2. Login User A
        console.log('\n2. Logging in User A...');
        const loginRes = await fetch(`${BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'userA_exp@example.com', password: 'password123' })
        });
        const { token } = await loginRes.json();
        console.log('User A logged in');

        // 3. Link Bank Account
        console.log('\n3. Linking Bank Account...');
        const linkRes = await fetch(`${BASE_URL}/banks/link`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ bankName: 'Global Bank', accountNumber: '1234567890' })
        });
        const bankAccount = await linkRes.json();
        console.log(`Bank Account linked: ${bankAccount.bankName}`);

        // 4. Deposit from Bank to Wallet
        const depositAmount = 1500;
        console.log(`\n4. Depositing ${depositAmount} from bank to wallet...`);
        const depositRes = await fetch(`${BASE_URL}/banks/deposit`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ accountId: bankAccount._id, amount: depositAmount })
        });
        const depositData = await depositRes.json();
        console.log(`Deposit complete. New Wallet Balance: ${depositData.userBalance}`);

        // 5. Check Transaction History
        console.log('\n5. Checking Transaction History...');
        const historyRes = await fetch(`${BASE_URL}/transactions`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const history = await historyRes.json();
        console.log(`Number of transactions: ${history.length}`);
        history.forEach((tx, i) => console.log(`${i + 1}. Amount: ${tx.amount}, Status: ${tx.status}`));

        if (depositData.userBalance === 1000 + depositAmount) { // 1000 is default starting balance
            console.log('\n✅ Expanded Verification Successful!');
        } else {
            console.log('\n❌ Expanded Verification Failed!');
        }

    } catch (error) {
        console.error('Test failed:', error.message);
    }
}

runTest();
