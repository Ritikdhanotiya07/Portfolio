
document.addEventListener("DOMContentLoaded", function() {
    new Typed("h2", {
        strings: ["FRONTEND DEVELOPER","WEB DESIGNER"],
        typeSpeed: 150,
        backSpeed: 200,
        loop: true,
        showCursor:false
    });
});

function openResume() {
    window.open('Ritik Dhanotiya Resume.pdf', '_blank');
}

function downloadResume() {
    const link = document.createElement('a');
    link.href = 'Ritik Dhanotiya Resume.pdf';
    link.download = 'Ritik Dhanotiya Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}