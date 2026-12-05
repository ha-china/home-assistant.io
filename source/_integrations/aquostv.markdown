---
description: 将 Sharp Aquos TV 集成到 Home Assistant 的说明。
ha_release: 0.35
ha_domain: aquostv
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Sharp Aquos TV** {% term integration %} 集成允许您控制 [Sharp Aquos TV](https://global.sharp/aquos/index.html)。

首次连接电视时，您需要在电视上接受 Home Assistant，以允许通信。

## 配置

要将电视添加到您的安装中，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
media_player:
  - platform: aquostv
    host: 192.168.0.10
```

{% configuration %}
host:
  description: Sharp Aquos TV 的 IP 地址/主机名，例如 `192.168.0.10`。
  required: true
  type: string
port:
  description: Sharp Aquos TV 的端口。
  required: false
  default: 10002
  type: integer
username:
  description: Sharp Aquos TV 的用户名。
  required: false
  default: admin
  type: string
password:
  description: Sharp Aquos TV 的密码。
  required: false
  default: password
  type: string
name:
  description: 您希望为 Sharp Aquos TV 起的名称。
  required: false
  type: string
power_on_enabled:
  description: 是否希望能够打开您的电视。
  required: false
  default: false
  type: boolean
{% endconfiguration %}

{% important %}
当您将 **power_on_enabled** 设置为 True 时，第一次必须使用遥控器打开电视。
之后您就可以通过 Home Assistant 打开电视了。
此外，当 **power_on_enabled** 设置为 True 时，关闭电视后电视上的 Aquos 标志将保持亮起，您的电视可能会消耗更多电量。
{% endimportant %}

## 目前已知支持的型号

- LC-40LE830U
- LC-40CFE6242E（无音量控制，未经完整测试，但可以轮询状态）
- LC-46LE830U
- LC-52LE830U
- LC-60LE830U
- LC-60LE635（无音量控制）
- LC-52LE925UN
- LC-60LE925UN
- LC-60LE857U
- LC-60EQ10U
- LC-60SQ15U
- LC-50US40（无音量控制，未经完整测试）
- LC-70LE650U
- LC-70LE747E（无音量控制）
- LC-60LE650U
- LC-80LE632U

如果您的型号不在列表中，请进行测试。如果一切正常，请将其添加到 [GitHub](https://github.com/home-assistant/home-assistant.io/blob/current/source/_integrations/aquostv.markdown) 上的列表中。
