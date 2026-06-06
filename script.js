// Simple script for week-view
document.addEventListener('DOMContentLoaded', () => {
    const donateButton = document.getElementById('donate-button');
    if (donateButton) {
        donateButton.addEventListener('click', () => {
            // Replace with actual Ko-fi URL
            window.open('https://ko-fi.com/yourusername', '_blank');
        });
    }
    
    // Placeholder for app content
    const contentDiv = document.getElementById('content');
    if (contentDiv) {
        contentDiv.innerHTML = `
            <h2>機能</h2>
            <ul>
                <li>週間ビューでの家計簿管理</li>
                <li>シンプルな入出金記録</li>
                <li>データのエクスポート/インポート</li>
            </ul>
            <p>このアプリはPWA対応で、オフラインでも使用可能です。</p>
        `;
    }
});
