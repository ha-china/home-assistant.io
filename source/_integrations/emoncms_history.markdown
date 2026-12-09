---
description: 将 Emoncms 历史记录集成到 Home Assistant 的说明。
ha_release: 0.31
ha_domain: emoncms_history
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Emoncms History** {% term integration %} 集成可以将 Home Assistant 收集的详细信息传输（写入）到 [Emoncms.org](https://emoncms.org/) 或您本地运行的 Emoncms 实例。它会将数据发送到 Emoncms 上的特定输入节点，并以实体 ID 作为键。之后，您可以使用收集的数据在 Emoncms 中创建订阅源（feed）和仪表盘。

要在您的安装中使用 `emoncms_history` {% term integration %} 集成，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
emoncms_history:
  api_key: YOUR_EMONCMS_WRITE_API_KEY
  url: https://emoncms.org
  inputnode: 19
  whitelist:
    - sensor.owm_temperature
    - sensor.owm_wind_speed
```

要从 Emoncms 读取信息到 Home Assistant，您可以使用 [`emoncms`](/home-assistant/integrations/emoncms) 集成。

{% configuration %}
api_key:
  description: 您的 Emoncms 用户的写入 API 密钥。
  required: true
  type: string
url:
  description: "Emoncms 的基础 URL，云端版本请使用 <https://emoncms.org>。对于自托管的 Emoncms 或 EmonPi，您可能需要使用 `http://x.x.x.x/emoncms` 这样的 URL。"
  required: true
  type: string
inputnode:
  description: 将在 Emoncms 内部使用的输入节点。请确保为此集成使用一个专用的、之前未使用过的节点！
  required: true
  type: integer
whitelist:
  description: 您想要发布的实体 ID 列表。
  required: true
  type: list
scan_interval:
  description:  定义收集白名单中实体状态并发送到 Emoncms 的频率（以秒为单位）。
  required: false
  type: integer
  default: 30
{% endconfiguration %}
