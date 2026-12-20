
document.addEventListener("DOMContentLoaded", function () {

    const canonical = document.querySelector(
        'link[rel="canonical"]'
    );

    const pageUrl = canonical
        ? canonical.href
        : window.location.href;

    const pageTitle = document.title;

    const url = encodeURIComponent(pageUrl);
    const title = encodeURIComponent(pageTitle);

    document.querySelectorAll("[data-share]").forEach(function (button) {

        button.addEventListener("click", async function () {

            const platform = button.dataset.share;

            const status = button
                .closest(".article-share")
                .querySelector(".share-status");

            let shareUrl = "";

            switch (platform) {

                case "linkedin":
                    shareUrl =
                        "https://www.linkedin.com/sharing/share-offsite/?url=" + url;
                    break;

                case "facebook":
                    shareUrl =
                        "https://www.facebook.com/sharer/sharer.php?u=" + url;
                    break;

                case "whatsapp":
                    shareUrl =
                        "https://wa.me/?text=" +
                        encodeURIComponent(pageTitle + "\n" + pageUrl);
                    break;

                case "email":
                    window.location.href =
                        "mailto:?subject=" + title +
                        "&body=" + encodeURIComponent(
                            pageTitle + "\n\n" + pageUrl
                        );
                    return;

                case "copy":
                    try {
                        await navigator.clipboard.writeText(pageUrl);
                        status.textContent = "Article link copied!";
                    } catch (error) {
                        window.prompt("Copy this article link:", pageUrl);
                    }
                    return;

                case "native":
                    if (navigator.share) {
                        try {
                            await navigator.share({
                                title: pageTitle,
                                url: pageUrl
                            });
                        } catch (error) {
                            if (error.name !== "AbortError") {
                                status.textContent =
                                    "Please use the Copy link button.";
                            }
                        }
                    } else {
                        window.prompt("Copy this article link:", pageUrl);
                    }
                    return;
            }

            if (shareUrl) {
                window.open(
                    shareUrl,
                    "_blank",
                    "noopener,noreferrer"
                );
            }

        });

    });

});
