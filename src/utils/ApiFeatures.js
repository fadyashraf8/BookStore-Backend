// /path/to/utils/ApiFeatures.js
export class ApiFeatures {
  constructor(mongooseQuery, queryString) {
    this.mongooseQuery = mongooseQuery;
    this.queryString = queryString;
  }

  // 1 - pagination (supports limit query param)
  paginate() {
    let page = Math.max(1, parseInt(this.queryString.page) || 1);
    let limit = Math.max(1, parseInt(this.queryString.limit) || 10);
    let skip = (page - 1) * limit;
    this.page = page;
    this.limit = limit;
    this.mongooseQuery.skip(skip).limit(limit);
    return this;
  }

  // 2 - filter (keeps numeric operators: gt,gte,lt,lte)
  filter() {
    let filterObj = { ...this.queryString };
    const exclude = ["page", "limit", "sort", "fields", "q", "keyword"];
    exclude.forEach((e) => delete filterObj[e]);

    let filterStr = JSON.stringify(filterObj);
    filterStr = filterStr.replace(/\b(gt|gte|lt|lte)\b/g, (m) => `$${m}`);
    filterObj = JSON.parse(filterStr);

    if (Object.keys(filterObj).length) {
      this.mongooseQuery.find(filterObj);
    }
    return this;
  }

  // 3 - sort (applies sorts if provided; consumer validates allowed fields)
  sort() {
    if (this.queryString.sort) {
      const sortedBy = this.queryString.sort.split(",").join(" ");
      this.mongooseQuery.sort(sortedBy);
    }
    return this;
  }

  // 4 - search: supports q or keyword against title and description
  search() {
    const kw = this.queryString.q || this.queryString.keyword;
    if (kw) {
      this.mongooseQuery.find({
        $or: [
          { title: { $regex: kw, $options: "i" } },
          { description: { $regex: kw, $options: "i" } },
        ],
      });
    }
    return this;
  }

  // 5 - select fields
  fields() {
    if (this.queryString.fields) {
      let fields = this.queryString.fields.split(",").join(" ");
      this.mongooseQuery.select(fields);
    }
    return this;
  }
}
