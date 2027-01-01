function Card({ title, description, image, action }) {
return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 text-center flex flex-col justify-center min-h-40">
      {image && (
    <img
          src={image}
          alt={title}
          className="w-full h-40 object-cover rounded-lg mb-4"
       />
     )}
      <h2 className="text-2xl font-bold text-slate-900">
        {title}
      </h2>

      <p className="text-slate-600 mt-4">
        {description}
      </p>
    
    {action && (
       <div className="mt-4">
          {action}
       </div>
    )}
    </div>
  )
}

export default Card