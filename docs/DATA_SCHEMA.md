# 目录契约 schemaVersion=2

根对象：schemaVersion、version、checkedAt、countries、programs。规范目录位于data/catalog.json，src/data.js为脚本封装副本。

项目核心字段：id（固定主键）、institution/name（官方英文名）、country/city、degree、directions、entryYear、duration、tuition、livingCost、requirements、deadlines、scholarship、curriculum、notes、sources、checkedAt、verification。

所有无法核实的事实使用null；空先修列表不表示无背景要求。tuition包含amount/currency/scope/feeStatus/year/source，不能混用本地与国际学费。duration包含min/max/requiresAssessment，范围不代表申请者能获得最短入口。

requirements按degree、grade、subject、courses、ielts/toeflNew、otherTests等结构记录。来源事实与UI语言分离。summary、curriculum、notes为双语编辑说明，标注非官方译文。

sources每条有id、url、fields、checkedAt、language、access、directHttpStatus；通过项目内source引用支持字段级核查。来源核对不等于全部字段核实。entryYear=null即适用年份未明确，不拿当前年份自动补齐。

用户导入结构需schemaVersion=2及programs数组，最多1000条；文件不超过2MB。导入校验结构与URL安全后，记录强制unreviewed、checkedAt=null，来源核验时间清空。不覆盖内置项目。导出目录可作为继续维护的起点。

新增国家/方向需同步国家元数据、分类、翻译及校验允许范围；再补数据来源与测试。真实更新必须重新核对，不得只修改checkedAt制造新鲜度。


v3目录支持9个国家/地区、7大专业类、USD/CAD/EUR/SGD等原始币种及年度/全程费用口径。国家及分类来自catalog根对象。stats()只统计reviewed记录，日期取已有核对日期最大值；导入未核实项目不增加已核实统计。字段完整度独立统计。
