---
description: 将 ELV PCA 301 开关集成到 Home Assistant 的说明。
ha_release: 0.95
ha_domain: elv
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**ELV PCA** {% term integration %} 允许您控制 [ELV PCA 301 智能开关](https://www.elv.de/funkschaltsteckdose-fuer-energiekostenmonitor-pca-301.html) 的状态。您需要一个 868 MHz 接口，例如刷入了 [pca-hex 固件](https://github.com/mhop/fhem-mirror/blob/master/fhem/FHEM/firmware/JeeLink_PCA301.hex) 的 [JeeLink](https://www.digitalsmarties.net/products/jeelink)。

## 配置

要在您的安装中使用 PCA 301 开关或插座，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
elv:
  device: SERIAL_PORT
```

此 {% term integration %} 将添加范围内所有的 PCA 301 开关。您可以读取以 kWh 为单位的总用电量以及以瓦特为单位的当前功率。

{% configuration %}
device:
  description: "串行控制台的路径。可通过以下命令获取：`ls /dev/tty*`。"
  required: true
  type: string
name: 
  description: 插座的默认名称。
  required: false
  type: string
{% endconfiguration %}
