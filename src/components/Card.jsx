export default function Card({image, title, description}) {
    return (
        <li>
            <img src={image} alt="" />
            <h3 className="text-2xl">{title}</h3>
            <p className="">{description}</p>
        </li>
    )
}
