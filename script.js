document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("form");

    if (!form) return;


    /*
     * Restore previously saved values
     */

    const inputs = form.querySelectorAll(
        "input, select, textarea"
    );

    inputs.forEach(input => {

        const savedValue =
            localStorage.getItem(
                "summerSchool_" + input.name
            );

        if (savedValue !== null) {

            if (input.type === "checkbox") {

                input.checked = savedValue === "true";

            } else {

                input.value = savedValue;

            }

        }

    });


    /*
     * Save values whenever they change
     */

    inputs.forEach(input => {

        input.addEventListener("input", () => {

            if (input.type === "checkbox") {

                localStorage.setItem(
                    "summerSchool_" + input.name,
                    input.checked
                );

            } else {

                localStorage.setItem(
                    "summerSchool_" + input.name,
                    input.value
                );

            }

        });

    });


    /*
     * Save before moving to next page
     */

    form.addEventListener("submit", event => {

        event.preventDefault();

        inputs.forEach(input => {

            if (input.type === "checkbox") {

                localStorage.setItem(
                    "summerSchool_" + input.name,
                    input.checked
                );

            } else {

                localStorage.setItem(
                    "summerSchool_" + input.name,
                    input.value
                );

            }

        });


        /*
         * Determine next page.
         * Each HTML page can override this with:
         *
         * data-next="..."
         */

        const nextPage =
            form.dataset.next;

        if (nextPage) {

            window.location.href = nextPage;

        }

    });

});

form.addEventListener("submit", function(event) {

    const requiredCheckboxes =
        form.querySelectorAll(
            'input[type="checkbox"][required]'
        );

    let allChecked = true;

    requiredCheckboxes.forEach(function(checkbox) {

        if (!checkbox.checked) {
            allChecked = false;
        }

    });

    if (!allChecked) {

        event.preventDefault();

        alert(
            "Please accept all declaration and consent statements before continuing."
        );

        return;
    }

    /* Save Section H */

    const applicationData =
        JSON.parse(
            localStorage.getItem("uccApplication")
        ) || {};

    applicationData.sectionH = {

        informationDeclaration:
            form.informationDeclaration.checked
                ? "Accepted"
                : "No",

        programmeRequirements:
            form.programmeRequirements.checked
                ? "Accepted"
                : "No",

        dataConsent:
            form.dataConsent.checked
                ? "Accepted"
                : "No",

        applicantSignature:
            document.getElementById(
                "applicantSignature"
            ).value,

        signatureDate:
            document.getElementById(
                "signatureDate"
            ).value,

        applicantPlace:
            document.getElementById(
                "applicantPlace"
            ).value

    };

    localStorage.setItem(
        "uccApplication",
        JSON.stringify(applicationData)
    );

});