---
description: 关于如何在 Home Assistant 中集成您的 Sisyphus Kinetic Art Table 的说明。
ha_release: 0.75
ha_domain: sisyphus
---

适用于 Home Assistant 的 [Sisyphus](https://sisyphus-industries.com/) {% term integration %} 允许您观察和控制您的 Sisyphus Kinetic Art Table。

目前 Home Assistant 支持以下设备类型：

- **灯（Light）** - 可用于让桌子休眠/唤醒，或调节桌灯的亮度。
- **媒体播放器（Media player）** - 可用于让桌子休眠/唤醒、播放/暂停、切换曲目，或开启/关闭随机播放。“音量”控制可调节桌子的运行速度。

如果已配置 Sisyphus 集成，每台 Sisyphus 桌子都会自动添加对应的灯和媒体播放器。

有两种方式可以配置此集成。若要自动发现您的桌子，请在您的 {% term "`configuration.yaml`" %} 中添加以下内容：

```yaml
# This will auto-detect all Sisyphus tables on your local network.
sisyphus:
```

自动检测可能会稍慢一些，因此如果您的桌子具有固定的 IP 地址或主机名，您可以在 {% term "`configuration.yaml`" %} 中添加一个桌子列表。例如：

```yaml
# This will skip auto-detection and add only the listed tables
sisyphus:
  - name: 'TABLE_NAME'
    host: "TABLE_IP_OR_HOSTNAME"
  - name: 'ANOTHER_TABLE_NAME'
    host: "ANOTHER_TABLE_IP_OR_HOSTNAME"
```

{% configuration %}
name:
  description: 桌子在 Home Assistant 中显示的名称
  required: true
  type: string
host:
  description: 桌子的主机名或 IP 地址
  required: true
  type: string
{% endconfiguration %}
