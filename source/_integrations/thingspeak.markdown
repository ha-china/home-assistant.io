---
description: 在 ThingSpeak 中记录一个实体
ha_release: 0.32
ha_domain: thingspeak
---

**ThingSpeak** {% term integration %} 让 Home Assistant 与 [ThingSpeak API](https://thingspeak.mathworks.com/) 进行通信。
目前，它一次只能记录一个实体，非常适合测试用途。如需长期存储，你应该使用 [InfluxDB 集成](/home-assistant/integrations/influxdb/)。

## 配置

你需要在 ThingSpeak 上创建一个[新频道](https://thingspeak.mathworks.com/channels/new)，并从你想使用的频道的 "API Keys" 标签页中获取你的 Write API Key。

要在你的安装中设置 ThingSpeak 集成，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
thingspeak:
  api_key: MY_API_KEY
  id: 1337
  whitelist: sensor.yr_temperature
```

{% configuration %}
api_key:
  description: 你的 ThingSpeak 频道 Write API 密钥。
  required: true
  type: string
id:
  description: 你想要的 ThingSpeak 频道的 ID。
  required: true
  type: integer
whitelist:
  description: 其状态应发送到该频道的实体名称。
  required: true
  type: string
{% endconfiguration %}
