---
description: 将 iotty 智能设备连接到 Home Assistant 的说明。
ha_release: '2024.8'
ha_domain: iotty
---

**iotty** {% term integration %} 集成（integration）可让您将 iotty 设备集成到 Home Assistant 中。iotty 产品系列包括用于灯光和大门的智能开关、用于百叶窗和卷帘的智能窗帘开关，以及智能插座。

## 前提条件

要使用此集成，您必须拥有 iotty 账户，并在账户配对过程中输入其凭据。
要创建 iotty 账户，您需要从 [App Store](https://apps.apple.com/app/id1230937401) 或 [Play Store](https://play.google.com/store/apps/details?id=com.dynamicait.iotty) 获取应用程序。

{% include integrations/config_flow.md %}

## 支持的设备

此集成目前支持以下 iotty 设备：

### iotty 智能开关

美版：

- [1-Switch Controller](https://iottysmarthome.com/products/1-switch-controller?variant=43630747058389)
- [2-Switch Controller](https://iottysmarthome.com/products/2-switch-controller?variant=43630751219925)
- [3-Switch Controller](https://iottysmarthome.com/products/3-switch-controller?variant=43630760493269)
- [4-Switch Controller](https://iottysmarthome.com/products/4-switch-controller?variant=43630774386901)

欧版：

- [E1 PLUS 智能开关 - 用于灯光和大门](https://iotty.uk/collections/prodotti-singoli/products/e1-e2-plus-smart-switch-for-lights-and-gates)
- [E2 PLUS 智能开关 - 用于灯光和大门](https://iotty.uk/collections/prodotti-singoli/products/e1-e2-plus-smart-switch-for-lights-and-gates?variant=48626603032911)
- [i3 PLUS 智能开关 - 用于灯光和大门](https://iotty.it/collections/prodotti-singoli/products/i3-plus-interruttore-intelligente-per-luci-e-cancelli)

### iotty 窗帘

- [E2S PLUS 智能窗帘开关 - 用于卷帘和百叶窗](https://iotty.uk/collections/frontpage/products/e2s-plus-smart-shades-switch-for-shutters-and-blinds)
- [i3S PLUS 智能窗帘开关 - 用于卷帘和百叶窗](https://iotty.it/collections/prodotti-singoli/products/i3s-plus-interruttore-intelligente-per-tende-e-tapparelle)

### iotty 插座

- [OiT PLUS 智能插座](https://iotty.it/collections/prodotti-singoli/products/oit-plus-presa-intelligente)
- [ODE PLUS 智能插座](https://iotty.de/collections/prodotti-singoli/products/ode-plus-smarte-steckdose)
- [OFR PLUS 智能插座](https://iotty.fr/collections/prodotti-singoli/products/ofr-plus-prise-intelligente)

### iotty 插座

- [iotty 智能插座 - 意大利](https://iotty.it/collections/prodotti-singoli/products/oit-plus-presa-intelligente)
- [iotty 智能插座 - 德国](https://iotty.de/collections/prodotti-singoli/products/ode-plus-smarte-steckdose)
- [iotty 智能插座 - 法国](https://iotty.fr/collections/prodotti-singoli/products/ofr-plus-prise-intelligente)

## 支持的实体

每个 iotty 设备会按每个开关位（gang）映射为一个 Home Assistant 设备，每个设备都有各自的开关（switch）实体。

### 开关

主要的、未命名的开关实体控制灯光开关或插座开关，用于开启或关闭与其相关的开关位。

### 窗帘

主要的、未命名的窗帘（cover）实体控制卷帘，可打开、关闭、停止，并将目标移动到特定位置。
