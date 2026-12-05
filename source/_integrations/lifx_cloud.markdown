---
description: 在 Home Assistant 中使用 LIFX 原生场景的说明。
ha_release: 0.43
ha_domain: lifx_cloud
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**LIFX Cloud** {% term integration %} 允许您激活 LIFX 手机应用存储在 LIFX 云端的场景。

要启用 LIFX Cloud {% term integration %}，请将其添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
scene:
  - platform: lifx_cloud
    token: YOUR_LIFX_TOKEN
```

然后您可以通过手机应用中的名称来激活每个场景：

```yaml
  - action: scene.turn_on
    target:
      entity_id: scene.goodnight
```

{% configuration %}
token:
  description: 您的 LIFX Cloud 账户的 API 令牌。
  required: true
  type: string
timeout:
  description: 网络超时时间（秒）。
  required: false
  default: 10
  type: integer
{% endconfiguration %}

### 获取 API 令牌

您可以在 LIFX 网站上创建 API 令牌：
1. 登录 [LIFX Cloud](https://cloud.lifx.com/)
2. 点击您的电子邮箱地址，选择 _Personal Access Tokens_
3. 现在点击 _Generate New Token_
4. 输入一个有意义的标签，例如 'Home Assistant'
5. 点击 _Generate_
6. 复制此时显示的令牌
7. 将令牌粘贴到 Home Assistant 配置文件中
