---
description: 如何在 Home Assistant 中集成 Tank Utility 传感器。
ha_release: 0.53
ha_domain: tank_utility
related:
  - docs: /docs/configuration/
    title: 配置文件
---

将 [Tank Utility](https://www.tankutility.com/) 丙烷罐监测器添加到 Home Assistant。

## 设置

### 身份验证

Tank Utility API 的身份验证使用与 [https://app.tankutility.com](https://app.tankutility.com) 相同的邮箱和密码凭据。

### 设备

设备列表中的每一项都是一个 24 字符的字符串。这些值可以通过在 [Tank Utility 设备页面](https://app.tankutility.com/#/devices)上点击图表底部的 **Usage Reports**（使用报告）链接找到。

设备项的值是 URL 路径的最后一段，例如，URL
[https://app.tankutility.com/#/reports/000000000000000000000000](https://app.tankutility.com/#/reports/000000000000000000000000) 表示 `000000000000000000000000` 是一个设备值。

### 使用 TankUtility API 获取设备 ID

1. 获取你的个人令牌：

   ```bash
   curl --user <my_username>:<my_password> https://data.tankutility.com/api/getToken
   ```

   JSON 响应结构应类似于：
   
   ```json
   {"token":"eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJleHAiOjE0MzgyMjQwODE0NjIsInYiOjAsImQiOnsidWleejoic2ltcGxlbG9naW46MzM1In0sImlhdCI6wwDIyMzk5NX0.kbYzxRtbGB2ke3IBgQTVMNQprHOWJZFgQQnPK6Wyas4"}
   ```

2. 获取你账户中的设备列表：

   ```bash
   curl https://data.tankutility.com/api/devices?token=<my_personal_token>
   ```

   JSON 响应结构应类似于：

   ```json
   {"devices":["54df6a066667531535371367","54ff69057492666782350667"]}
   ```

## 配置

要启用该{% term integration %}，请将以下行添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: tank_utility
    email: YOUR_EMAIL_ADDRESS
    password: YOUR_PASSWORD
    devices:
      - "000000000000000000000000"
```

{% configuration %}
email:
  description: "你的 [https://app.tankutility.com](https://app.tankutility.com) 邮箱地址。"
  required: true
  type: string
password:
  description: "你的 [https://app.tankutility.com](https://app.tankutility.com) 密码。"
  required: true
  type: string
devices:
  description: 要监测的所有设备。
  required: true
  type: map
{% endconfiguration %}
