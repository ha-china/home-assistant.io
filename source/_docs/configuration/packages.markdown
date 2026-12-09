---
title: "配置包"
description: "配置包让您可以将来自多个集成的相关 YAML 配置打包到一个文件中，从而让大型配置保持井然有序。"
---

Home Assistant 中的配置包（packages）提供了一种将来自多个集成的配置打包在一起的方式。您可以使用配置包来包含多个集成或集成的部分内容，方式是使用[拆分配置](/home-assistant/docs/configuration/splitting_configuration/)中介绍的任意 `!include` 指令。

配置包在配置文件的核心 `homeassistant/packages` 下进行配置，其格式为包名（不含空格，全部小写），后跟一个包含该包配置的字典。例如，包 `pack_1` 的创建方式如下：

```yaml
homeassistant:
  ...
  packages:
    pack_1:
      ...package configuration here...
```

包配置可以包含：`switch`、`light`、`automation`、`groups`，或大多数其他 Home Assistant 集成，包括硬件平台。

它可以内联指定，也可以使用 `!include` 放在单独的 {% term YAML %} 文件中。

内联示例，主 {% term "`configuration.yaml`" %}：

```yaml
homeassistant:
  ...
  packages:
    pack_1:
      switch:
        - platform: rest
          ...
      light:
        - platform: rpi
          ...
```

包含示例，主 {% term "`configuration.yaml`" %}：

```yaml
homeassistant:
  ...
  packages:
    pack_1: !include my_package.yaml
```

文件 `my_package.yaml` 包含“顶层”配置：

```yaml
switch:
  - platform: rest
    ...
light:
  - platform: rpi
    ...
```

对于将被合并的配置包，有一些规则：

1. 基于平台的集成（`light`、`switch` 等）总是可以合并。
2. 实体由代表 entity_id 的键来标识的集成（`{key: config}`），其“键”在配置包之间以及与主配置文件之间必须唯一。

    例如，如果主配置中有以下内容，则不允许在配置包中为 `input_boolean` 再次使用 "my_input"：

    ```yaml
    input_boolean:
      my_input:
    ```

3. 任何非平台 [1] 的集成，或以实体 ID 为键的字典 [2]，只有在其键（列表除外）仅被定义一次的情况下才能合并。

{% tip %}
配置包中的集成只能使用配置样式 1 来指定平台条目，即所有平台都归组在集成名称之下。
{% endtip %}

## 创建 packages 文件夹

组织配置包的一种方法是在 Home Assistant 配置目录中创建一个名为 "packages" 的文件夹。在这个 packages 文件夹中，您可以在 {% term YAML %} 文件中存储任意数量的配置包，并按照自己的需要将这些配置包组织到 {% term YAML %} 文件和子文件夹中。使用 `!include_dir_named` 时，文件名会被用作包名。这意味着文件名必须全局唯一，即使跨子文件夹也是如此。在 {% term "`configuration.yaml`" %} 中添加以下条目，将加载这个 _packages_ 文件夹及其子文件夹中的所有 {% term YAML %} 文件：

```yaml
homeassistant:
  packages: !include_dir_named packages
```

这种方法的好处是，可以将集成某个系统所需的全部配置集中到一个文件中，而不是分散在多个文件中。

您也可以将 `!include_dir_merge_named` 用于配置包。这两个指令的区别在于它们处理文件内容的方式。使用 `!include_dir_named` 时，每个文件的内容直接放在包名（即文件名）之下，因此内容使用的缩进与它在 {% term "`configuration.yaml`" %} 中 `packages:` 键内的缩进相同。这意味着您可以从主配置文件中复制并粘贴元素。而使用 `!include_dir_merge_named` 时，包名必须是文件内的顶层键，因此内容需要额外一级缩进，并且无法直接从配置文件中复制粘贴。

```yaml
homeassistant:
  packages: !include_dir_merge_named packages
```

以及 `packages/subsystem1/functionality1.yaml` 中：

```yaml
subsystem1_functionality1:
  input_boolean:
  ...
  binary_sensor:
  ...
  automation:
```

## 使用配置包自定义实体

可以在配置包内[自定义实体](/home-assistant/docs/configuration/customizing-entities/)。只需在以下位置创建您的自定义条目：

```yaml
homeassistant:
  customize:
```

{% important %}
如果您正在将配置迁移到配置包中，`auth_providers` 必须保留在您的 {% term "`configuration.yaml`" %} 文件中。请参阅[身份验证提供程序](/home-assistant/docs/authentication/providers/#configuring-auth-providers)的一般文档。

这是因为 Home Assistant 在启动过程中、在处理配置包之前，会先处理 `auth_providers` 配置。
{% endimportant %}
