// resources/js/bootstrap.js

import axios from 'axios';
import 'vite/modulepreload-polyfill';

axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
