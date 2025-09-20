import  image from'../assets/news.jpg'
const NewsItem = ({ title, description, src, url }) => {
    return (
      <div
        className="card bg-dark text-light mb-3 d-inline-block my-3 mx-3 px-2 py-2"
        style={{ maxWidth: "380px", maxHeight:"600px" }}
      >
        <img
          src={src?src:image }
          style={{ height: "250px", width: "360px" }}
          className="card-img-top w-100"
          alt={title}
        />
        <div className="card-body">
          <h5 className="card-title">{title.length > 50 ? title.slice(0, 50) + "..." : title}</h5>
          <p className="card-text">
            {description.length > 90 ? description.slice(0, 90) + "..." : description}
          </p>
          <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Read More
          </a>
        </div>
      </div>
    );
  };
  
  export default NewsItem;
  