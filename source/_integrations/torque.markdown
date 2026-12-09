---
description: 将 Torque 传感器集成到 Home Assistant 的说明。
ha_release: '0.10'
ha_domain: torque
---

**Torque** {% term integration %} 集成允许您通过 Torque 移动应用程序监控从蓝牙 OBD2 适配器中继的 [Torque](https://torque-bhp.com/) 数据。

## 设置

要在您的安装中使用 Torque 传感器，您必须同时配置 Torque 移动应用程序和 Home Assistant。

### Torque 应用程序

在 **Settings** > **Data Logging & Upload** 中：

在 **Logging Preferences** 标题下：

- 点击 **Select what to log**，激活右上角的菜单，然后选择 **Add PID to log**。
- 选择您感兴趣的条目。

在 **Realtime Web Upload** 标题下：

- 勾选 **Upload to web-server**。
- 在 **Web-server URL** 中输入 `https://HOST/api/torque` 或 `https://@/HOST:PORT/api/torque`，其中 `HOST` 和 `PORT` 是您可从外部访问的 Home Assistant HTTP 主机。要使用 Bearer Token，必须启用 [SSL/TLS](/home-assistant/docs/ecosystem/certificates/)。
- 启用 **Send HTTPS: Bearer Token**（自 Torque Pro 1.12.46 起可用）
- 将任意 Home Assistant 用户的长期访问令牌（Long-Lived Access Token）粘贴到 **Set Bearer Token** 字段中。
- 在 **User Email Address** 中输入一个电子邮件地址（可以是任何您喜欢的非空字符串）。
- 可选：设置 **Web Logging Interval**。默认的 2 秒可能会很快填满 Home Assistant 的历史数据库。

### 配置

将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: torque
    email: your_configured@email.com
```

{% configuration %}
name:
  description: 车辆名称（由您选择）。
  required: false
  default: vehicle
  type: string
email:
  description: 在 Torque 应用程序中配置的 Email address 字段的值。不必符合电子邮件格式。
  required: true
  type: string
{% endconfiguration %}
