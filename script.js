
$(document).ready(function () {

    // Submit registration form
    $("#registrationForm").on("submit", function (event) {

        event.preventDefault();

        const form = this;

        // Validate form fields
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        // Collect student details
        const student = {
            "Full Name": $("#studentName").val().trim(),
            "Email Address": $("#email").val().trim(),
            "Phone Number": $("#phone").val().trim(),
            "Gender": $("input[name='gender']:checked").val(),
            "Course": $("#course").val(),
            "Academic Year": $("#year").val(),
            "Address": $("#address").val().trim()
        };

        // Generate a registration ID for this submission
        const registrationId =
            "STU" + Date.now().toString().slice(-8);

        $("#registrationId").text(registrationId);

        // Clear previously displayed details
        $("#studentDetails").empty();

        // Display submitted details dynamically
        $.each(student, function (label, value) {

            const row = $("<div>").addClass("detail-row");

            const labelElement = $("<span>")
                .addClass("detail-label")
                .text(label);

            const valueElement = $("<span>")
                .addClass("detail-value")
                .text(value);

            row.append(labelElement);
            row.append(valueElement);

            $("#studentDetails").append(row);
        });

        // Hide form and display submitted details
        $("#formSection").slideUp(500, function () {

            $("#successSection").fadeIn(500);

            $("html, body").animate({
                scrollTop: $("#successSection").offset().top - 30
            }, 500);

        });

    });


    // Print submitted details
    $("#printBtn").on("click", function () {
        window.print();
    });


    // Start a new registration
    $("#newRegistrationBtn").on("click", function () {

        $("#registrationForm")[0].reset();

        $("#successSection").fadeOut(300, function () {
            $("#formSection").slideDown(400);
        });

    });


    // Input focus effects
    $("input:not([type='radio']), select, textarea").on("focus", function () {
        $(this).css("border-color", "#00d4ff");
    });

    $("input:not([type='radio']), select, textarea").on("blur", function () {
        $(this).css("border-color", "#293b5c");
    });

});
