---
description: 将小米电视集成到 Home Assistant 的说明。
ha_release: 0.64
ha_domain: xiaomi_tv
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Xiaomi TV** {% term integration %} 集成允许您控制 [小米电视](https://www.mi.com/global/mitv3s/65flat/)。
Xiaomi TV 集成仅支持运行 MIUI 的小米电视。

您需要确保电视已连接到互联网，并且您的 Home Assistant 实例位于同一网络中。

要将电视添加到您的安装中，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
media_player:
  - platform: xiaomi_tv
```

{% important %}
在启动或重启 Home Assistant 时，请确保您的电视处于关闭状态。这是电视本身的缺陷。
{% endimportant %}

{% configuration %}
host:
  description: "小米电视的 IP 地址，例如 `192.168.0.10`。"
  required: false
  type: string
name:
  description: 在前端显示的名称。
  required: false
  default: Xiaomi TV
  type: string
{% endconfiguration %}

如果您未在配置文件中设置 host，本地电视将被自动发现。

要手动添加电视，您可以使用以下配置：

```yaml
# Example configuration.yaml entry
media_player:
  - platform: xiaomi_tv
    host: YOUR_TV_IP
    name: YOUR_TV_NAME
```

{% note %}
该平台永远不会关闭您的电视。相反，它会让电视进入睡眠状态并被唤醒。这可能很有用，因为电视所选的信号源将保持不变。这实际上会将您的电视变成一台普通电视。
{% endnote %}
