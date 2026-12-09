---
description: 关于如何将 X 通知添加到 Home Assistant 的说明。
ha_release: 0.12
ha_domain: twitter
---

**X** {% term integration %} 使用 [X](https://twitter.com) 来发送来自 Home Assistant 的通知。

## 设置

请确保您已注册 X 开发者账号，然后前往 [X Apps](https://developer.twitter.com/en/portal/dashboard) 并创建一个应用。如果您还没有开发者账号，则需要先申请，审批可能需要一些时间。

### 应用权限

如果不执行此步骤，您的应用将只获得读取权限，无法代表您的账号在 X 上发布推文。

1. 访问该应用的 **Settings**（设置）。
2. 在 **User authentication settings**（用户身份验证设置）下选择 `Set up`。
3. 勾选 `OAuth 1.0a` 复选框。
4. 将应用权限设置为 `Read and write`（读写）。
5. 输入 `callback`（回调）和 `website`（网站）URL，然后点击保存。

对于本集成来说，回调或网站 URL 填写什么内容并不重要。

### 生成令牌和密钥

1. 访问该应用的 **Keys and tokens**（密钥和令牌）。
2. 在 **Consumer keys** 下选择 `Regenerate`，以获取您的 **Consumer Key** 和 **Consumer Secret**。
3. 在 **Access Tokens and Secret** 下选择 `Regenerate`，以获取您的 **Access Token** 和 **Access Token Secret**。

## 配置

要将 X 添加到您的安装中，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容：

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: twitter
    consumer_key: YOUR_API_KEY
    consumer_secret: YOUR_API_SECRET
    access_token: YOUR_ACCESS_TOKEN
    access_token_secret: YOUR_ACCESS_SECRET
```

{% configuration %}
name:
  description: 设置可选参数 `name` 可以创建多个通知器。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
  required: false
  default: "`notify`"
  type: string
consumer_key:
  description: 该应用的 Consumer Key（API Key）。
  required: true
  type: string
consumer_secret:
  description: 该应用的 Consumer Secret（API Secret）。
  required: true
  type: string
access_token:
  description: 该应用的 Access Token。
  required: true
  type: string
access_token_secret:
  description: 该应用的 Access Token Secret。
  required: true
  type: string
username:
  description: "X 用户名，不带 `@` 或带 `@` 并加引号，用于私信。"
  required: false
  type: string
{% endconfiguration %}

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。
