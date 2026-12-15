const searchbtn = document.querySelector(".search");
const usernameinp = document.querySelector(".usernameinp");
const card = document.querySelector(".card");
const statusRegion = document.querySelector("#status");
const usernamePattern = /^[a-z\d]+(?:-[a-z\d]+)*$/i;

const lookupTimeoutMs = 10_000;

async function getGitHubData(path) {
    const request = new AbortController();
    const timer = setTimeout(() => request.abort(), lookupTimeoutMs);
    try {
        const response = await fetch(new URL(path, "https://api.github.com"), {
            headers: { Accept: "application/vnd.github+json" },
            signal: request.signal
        });
        if (response.status === 404) throw new Error("GitHub user not found.");
        if (response.status === 429 || (response.status === 403 &&
            (response.headers.get("x-ratelimit-remaining") === "0" ||
             response.headers.has("retry-after")))) {
            throw new Error("GitHub request limit reached. Please try again later.");
        }
        if (!response.ok) throw new Error("GitHub could not complete the request.");
        return await response.json();
    } catch (error) {
        if (request.signal.aborted) {
            throw new Error("GitHub took too long to respond. Please try again.");
        }
        throw error;
    } finally {
        clearTimeout(timer);
    }
}

function getProfileData(username) {
    return getGitHubData(`/users/${encodeURIComponent(username)}`);
}

function getRepos(username) {
    return getGitHubData(`/users/${encodeURIComponent(username)}/repos?sort=updated`);
}

function trustedUrl(value, hostname) {
    try {
        const url = new URL(value);
        if (url.protocol === "https:" && url.hostname === hostname &&
            !url.username && !url.password && !url.port) return url.href;
    } catch {
        return null;
    }
    return null;
}

function decorateProfileData(details) {
    card.innerHTML = `
        <!-- Avatar and Name -->
        <div class="flex items-center space-x-4">
          <img
            data-avatar
            alt=""
            class="w-20 h-20 rounded-full border-4 border-blue-500"
          />
          <div>
            <h2 class="text-2xl font-bold"><span data-field="name"></span></h2>
            <p class="text-gray-500 dark:text-gray-400"><span data-field="login"></span></p>
          </div>
        </div>

        <!-- Bio -->
        <p class="text-sm text-gray-600 dark:text-gray-300">
            <span data-field="bio"></span>
        </p>

        <!-- Location -->
        <p class="text-sm text-gray-600 dark:text-gray-400"><span data-field="location"></span></p>
        <!-- Company -->
        <p class="text-sm text-gray-600 dark:text-gray-400"><span data-field="company"></span></p>

        <!-- Stats -->
        <div class="flex justify-between text-center pt-4 border-t border-gray-200 dark:border-gray-700">
          <div>
            <p class="text-lg font-semibold text-blue-600 dark:text-blue-400"><span data-field="public_repos"></span></p>
            <p class="text-sm text-gray-500 dark:text-gray-400">Repos</p>
          </div>
          <div>
            <p class="text-lg font-semibold text-blue-600 dark:text-blue-400"><span data-field="followers"></span></p>
            <p class="text-sm text-gray-500 dark:text-gray-400">Followers</p>
          </div>
          <div>
            <p class="text-lg font-semibold text-blue-600 dark:text-blue-400"><span data-field="following"></span></p>
            <p class="text-sm text-gray-500 dark:text-gray-400">Following</p>
          </div>
        </div>

        <!-- Profile Link -->
        <a
          data-profile-link hidden
          target="_blank" rel="noopener noreferrer"
          class="block text-center mt-4 text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium"
        >
          View Full Profile →
        </a>`;
    const fields = {
        name: details.name || details.login || "GitHub user",
        login: details.login ? `@${details.login}` : "",
        bio: details.bio || "No bio available",
        location: `📍 ${details.location || "N/A"}`,
        company: `🏢 ${details.company || "N/A"}`,
        public_repos: details.public_repos ?? "—",
        followers: details.followers ?? "—",
        following: details.following ?? "—"
    };
    for (const [field, value] of Object.entries(fields)) {
        card.querySelector(`[data-field="${field}"]`).textContent = value;
    }

    const avatar = card.querySelector("[data-avatar]");
    const avatarUrl = trustedUrl(details.avatar_url, "avatars.githubusercontent.com");
    if (avatarUrl) {
        avatar.src = avatarUrl;
        avatar.alt = `${fields.name}’s avatar`;
        avatar.referrerPolicy = "no-referrer";
    } else {
        avatar.remove();
    }

    const link = card.querySelector("[data-profile-link]");
    const profileUrl = trustedUrl(details.html_url, "github.com");
    if (profileUrl) {
        link.href = profileUrl;
        link.hidden = false;
    } else {
        link.remove();
    }
}

searchbtn.form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (searchbtn.disabled) return;

    const username = usernameinp.value.trim();
    if (!usernamePattern.test(username) || username.length > 39) {
        const message = username
            ? "Enter an account name of up to 39 letters, digits and single internal hyphens."
            : "Enter a GitHub username.";
        card.textContent = message;
        statusRegion.textContent = message;
        usernameinp.focus();
        return;
    }

    searchbtn.disabled = true;
    card.setAttribute("aria-busy", "true");
    card.textContent = "Loading profile…";
    statusRegion.textContent = "Loading profile.";
    try {
        const data = await getProfileData(username);
        if (!data || typeof data.login !== "string") {
            throw new Error("GitHub returned an incomplete profile.");
        }
        decorateProfileData(data);
        statusRegion.textContent = `Profile loaded for ${data.login}.`;
    } catch (error) {
        const message = error instanceof TypeError || error instanceof SyntaxError
            ? "Could not load the profile. Check your connection and try again."
            : error.message;
        card.textContent = message;
        statusRegion.textContent = message;
    } finally {
        card.removeAttribute("aria-busy");
        searchbtn.disabled = false;
    }
});
