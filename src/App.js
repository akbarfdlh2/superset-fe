import axios from 'axios';
import { embedDashboard } from "@superset-ui/embedded-sdk";
import './App.css';
import { useEffect } from 'react';

axios.defaults.withCredentials = true;

const supersetUrl = 'http://localhost:8088';
const supersetApiUrl = supersetUrl + '/api/v1/security';
const dashboardId = "c284a754-a1a1-4d26-b9a1-3a3713df43c6";

async function getToken() {
  const csrfRes = await axios.get(supersetApiUrl + '/csrf_token');
  const csrfToken = csrfRes.data.result;

  const login_body = {
    password: "admin",
    provider: "db",
    refresh: true,
    username: "admin"
  };
  const login_headers = {
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken
    }
  };

  const { data } = await axios.post(supersetApiUrl + '/login', login_body, login_headers);
  const access_token = data['access_token'];

  const guest_token_body = JSON.stringify({
    resources: [
      {
        type: "dashboard",
        id: dashboardId,
      }
    ],
    rls: [],
    user: {
      username: "report-viewer",
      first_name: "report-viewer",
      last_name: "report-viewer",
    }
  });

  const guest_token_headers = {
    headers: {
      "Content-Type": "application/json",
      Authorization: 'Bearer ' + access_token,
      "X-CSRFToken": csrfToken
    }
  };

  await axios.post(supersetApiUrl + '/guest_token/', guest_token_body, guest_token_headers).then(dt => {
    embedDashboard({
      id: dashboardId,
      supersetDomain: supersetUrl,
      mountPoint: document.getElementById("superset-container"),
      fetchGuestToken: () => dt.data['token'],
      dashboardUiConfig: {
        hideTitle: true,
        filters: {
          expanded: false,
        }
      }
    });
  });

  const iframe = document.querySelector("iframe");
  if (iframe) {
    iframe.style.width = '100%';
    iframe.style.minHeight = '100%';
    iframe.style.overflow = 'hidden';
    iframe.style.border = 'none';
    iframe.scrolling = 'no';
  }
}

function App() {
  useEffect(() => {
    getToken();
  }, []);
  return (
    <div className="App">
      <div id='superset-container'></div>
    </div>
  );
}

export default App;
