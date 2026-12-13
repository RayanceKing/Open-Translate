// UI metadata for every translation engine. Kept free of network code so the
// options page can import it without pulling in the provider implementations.

// Pinned order for the engine dropdown / service list. `indextranslate` sits
// right after the core free engines so it leads the AI group in every UI
// (options page, popup and the userscript's engine list).
const ENGINE_PRIORITY = ['auto', 'apple', 'microsoft', 'google', 'indextranslate'];

const ENGINE_CATALOG_DATA = [
  {
    id: 'auto',
    name: '自动',
    tag: '智能',
    note: '并发请求所有已配置且可用的翻译引擎，优先使用最快返回的译文。',
    fields: []
  },
  {
    id: 'google',
    name: 'Google 翻译',
    tag: '免费',
    note: '公共 gtx 端点，无需密钥，速度快；高频调用可能被限流。',
    fields: []
  },
  {
    id: 'mymemory',
    name: 'MyMemory',
    tag: '免费',
    note: '公益翻译记忆库，单次最多 500 字符，适合作为备用引擎。',
    fields: []
  },
  {
    id: 'deepl',
    name: 'DeepL',
    tag: '需密钥',
    note: '译文质量优秀，支持术语表。免费额度需在 DeepL 后台申请 API Key。',
    fields: [
      { key: 'key', label: 'API Key', type: 'password', placeholder: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx:fx' },
      { key: 'pro', label: '使用 Pro 端点', type: 'switch', hint: '付费账号改为 api.deepl.com' }
    ]
  },
  {
    id: 'deeplx',
    name: 'DeepLX',
    tag: '自建',
    note: '开源自托管的 DeepL 兼容服务（上游现名 DLX），无需官方 API Key。填写实例地址后即自动加入「自动」引擎；留空则不参与。',
    fields: [
      { key: 'url', label: '实例地址', type: 'text', placeholder: 'http://localhost:1188 或完整 /translate 地址' },
      { key: 'token', label: '访问令牌（可选）', type: 'password', placeholder: '服务端 -token / TOKEN 的值' }
    ]
  },
  {
    id: 'microsoft',
    name: 'Microsoft 翻译',
    tag: '免费',
    note: '默认走 Bing 翻译页使用的公开通道，无需密钥即可使用。遇到限流或需要更高配额时，可开启下方开关改用你自己的 Azure 订阅。',
    fields: [
      { key: 'useKey', label: '使用 Azure 密钥', type: 'switch', hint: '关闭时使用免费通道' },
      { key: 'key', label: '订阅密钥', type: 'password', placeholder: 'Azure Translator Key', dependsOn: 'useKey' },
      { key: 'region', label: '区域', type: 'text', placeholder: 'global / eastasia', dependsOn: 'useKey' }
    ]
  },
  {
    id: 'libre',
    name: 'LibreTranslate',
    tag: '自建',
    note: '开源可自部署，数据完全不出你的服务器。填写实例地址即可。',
    fields: [
      { key: 'url', label: '实例地址', type: 'text', placeholder: 'https://libretranslate.example.com' },
      { key: 'key', label: 'API Key（可选）', type: 'password', placeholder: '留空表示实例未开启鉴权' }
    ]
  },
  {
    id: 'apple',
    name: '系统翻译',
    tag: '系统',
    note: '调用设备内置的翻译框架，文本在本地完成翻译。',
    fields: []
  },
  {
    id: 'openai',
    name: 'OpenAI',
    tag: 'AI',
    note: '也可填任何 OpenAI 兼容网关地址（如 one-api、OpenRouter、本地 Ollama）。',
    fields: [
      { key: 'baseUrl', label: '接口地址', type: 'text', placeholder: 'https://api.openai.com/v1' },
      { key: 'apiKey', label: 'API Key', type: 'password', placeholder: 'sk-...' },
      { key: 'model', label: '模型', type: 'text', placeholder: 'gpt-4o-mini' }
    ]
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    tag: 'AI',
    note: '国内直连友好，价格低，长段落表现稳定。',
    fields: [
      { key: 'baseUrl', label: '接口地址', type: 'text', placeholder: 'https://api.deepseek.com/v1' },
      { key: 'apiKey', label: 'API Key', type: 'password', placeholder: 'sk-...' },
      { key: 'model', label: '模型', type: 'text', placeholder: 'deepseek-chat' }
    ]
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    tag: 'AI',
    note: '免费额度较高，长文本上下文友好。',
    fields: [
      { key: 'apiKey', label: 'API Key', type: 'password', placeholder: 'AIza...' },
      { key: 'model', label: '模型', type: 'text', placeholder: 'gemini-2.0-flash' }
    ]
  },
  {
    id: 'claude',
    name: 'Claude',
    tag: 'AI',
    note: '语言自然度好；浏览器直连需要 Anthropic 允许，扩展会自动附加对应请求头。',
    fields: [
      { key: 'apiKey', label: 'API Key', type: 'password', placeholder: 'sk-ant-...' },
      { key: 'model', label: '模型', type: 'text', placeholder: 'claude-3-5-haiku-latest' }
    ]
  },
  {
    id: 'custom',
    name: '自定义接口',
    tag: '自定义',
    note: '兼容 OpenAI Chat Completions 格式的第三方或本地翻译接口。接口地址填到 /v1 即可（填完整的 /chat/completions 会自动裁剪）；需要鉴权时填 API Key，留空则不发送 Authorization 头——空的 Bearer 会被多数网关判为 HTTP 401。本项目只发送 Authorization: Bearer，若网关要求 api-key 等自定义头，请用本地桥接代理转发。',
    fields: [
      { key: 'name', label: '服务名称', type: 'text', placeholder: '我的翻译服务' },
      { key: 'baseUrl', label: '接口地址', type: 'text', placeholder: 'https://example.com/v1' },
      { key: 'apiKey', label: 'API Key', type: 'password', placeholder: '可留空' },
      { key: 'model', label: '模型', type: 'text', placeholder: 'gpt-4o-mini' }
    ]
  },
  {
    id: 'indextranslate',
    name: 'Index 翻译',
    tag: 'AI',
    note: 'B 站开源的 Index-Translate 翻译模型，兼容 OpenAI 接口，无需密钥即可免费使用，支持 150 种语言，对中文与网络用语友好；原生视觉编码器同时支持图片翻译，可在「漫画模式」里选作视觉引擎。Safari 原生版会把该接口的请求交给 App 的网络层（URLSession）转发，不携带浏览器扩展的 Origin，可避开 B 站风控的 HTTP 412；浏览器扩展直连仍可能被拦截，此时请把接口地址改为官方本地桥接 http://127.0.0.1:8080/v1（运行 python inference/llm/call_api.py --serve）、或自建 vLLM http://127.0.0.1:8000/v1。',
    fields: [
      { key: 'baseUrl', label: '接口地址', type: 'text', placeholder: 'https://index-translate.bilibili.com/v1' },
      { key: 'apiKey', label: 'API Key（可选）', type: 'password', placeholder: '可留空' },
      { key: 'model', label: '模型', type: 'text', placeholder: 'Index-Translate-35B-A3B' }
    ]
  }
];

export const ENGINE_CATALOG = ENGINE_CATALOG_DATA.sort((left, right) => {
  const leftIndex = ENGINE_PRIORITY.indexOf(left.id);
  const rightIndex = ENGINE_PRIORITY.indexOf(right.id);
  return (leftIndex < 0 ? ENGINE_PRIORITY.length : leftIndex) -
    (rightIndex < 0 ? ENGINE_PRIORITY.length : rightIndex);
});

export const ENGINE_BY_ID = Object.fromEntries(ENGINE_CATALOG.map(engine => [engine.id, engine]));

export function engineName(id) {
  return ENGINE_BY_ID[id]?.name || id;
}
