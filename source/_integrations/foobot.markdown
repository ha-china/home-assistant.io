---
description: 在 Home Assistant 中设置 Foobot 空气质量传感器的说明。
ha_release: 0.66
ha_domain: foobot
---

**Foobot** {% term integration %} 将从你自己的 [Foobot 设备](https://foobot.io/features/)获取空气质量数据。

此传感器需要 API 令牌。请在 [Foobot API 网站](https://api.foobot.io/apidoc/index.html)获取。

## 配置平台

要启用此传感器，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中：

```yaml
sensor:
  - platform: foobot
    token: FOOBOT_SECRET_KEY
    username: FOOBOT_USERNAME
```

{% configuration %}
  token:
    description: Foobot API 的令牌。
    required: true
    type: string
  username:
    description: 你的 Foobot 用户名，用于获取与账户关联的设备。
    required: true
    type: string
{% endconfiguration %}

## 可用的指标

每十分钟，它将获取以下测量值在过去十分钟的平均值：

  - 温度
  - 湿度
  - Co2
  - VOC
  - PM2.5
  - [指数](https://help.foobot.io/hc/en-us/articles/204814371-What-does-central-number-mean-)
