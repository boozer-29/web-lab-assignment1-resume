$(document).ready(function () {
    // Fade the whole page in
    $(".page").hide().fadeIn(800);

    // Animate each skill bar up to its data-level percentage
    $(".fill").each(function () {
        $(this).animate({ width: $(this).data("level") + "%" }, 1500);
    });

    // Print / Save as PDF button
    $("#printBtn").click(function () {
        window.print();
    });

    // Bio-data page: work out age from date of birth, and show today's date
    const dob = new Date("2005-01-01"); // change this to your date of birth
    const now = new Date();
    let age = now.getFullYear() - dob.getFullYear();
    if (now < new Date(now.getFullYear(), dob.getMonth(), dob.getDate())) age--;
    $("#age").text(age + " years");
    $("#today").text(now.toLocaleDateString("en-IN"));
});
