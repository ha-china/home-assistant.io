---
description: 将意大利铁路数据（来自 ViaggiaTreno API）集成到 Home Assistant 的方法。
ha_release: 0.58
ha_domain: viaggiatreno
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Trenitalia ViaggiaTreno** {% term integration %} 将通过公开的 [ViaggiaTreno](http://viaggiatreno.it) API 为您提供已配置车次编号和车站的相关信息。

要启用该 {% term integration %}，您至少需要两个参数：`train_id` 和 `station_id`。

前者只需查看 [ViaggiaTreno](http://viaggiatreno.it/) 时刻表即可获得，后者可以通过专用的 API 端点获取：
`http://www.viaggiatreno.it/infomobilita/resteasy/viaggiatreno/autocompletaStazione/<Station name>`
（例如，`http://www.viaggiatreno.it/infomobilita/resteasy/viaggiatreno/autocompletaStazione/ROMA` 将列出所有以 *ROMA* 开头的车站名称（及其编号））。

{% note %}
`station_id` 指的是列车的**出发车站**。如果车次编号与车站编号不匹配，传感器将不会返回任何数据。
{% endnote %}

然后将数据添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: viaggiatreno
    train_id: 12279
    station_id: S08409
```

{% configuration %}
train_id:
  description: 车次的 ID。
  required: true
  type: integer
station_id:
  description: 出发车站的 ID。
  required: true
  type: integer
train_name:
  description: 传感器的名称。默认为 'Train <train id> from <station id>'。
  required: false
  type: string
{% endconfiguration %}

{% note %}
在未来的实现中，可以使用车站名称自动搜索最匹配的车站编号，而无需手动指定。
{% endnote %}

公开的时刻表数据来自 [ViaggiaTreno](http://viaggiatreno.it)。

{% note %}
API 的使用说明（意大利语）可在以下地址获取：
https://github.com/bluviolin/TrainMonitor/wiki/API-del-sistema-Viaggiatreno
{% endnote %}
