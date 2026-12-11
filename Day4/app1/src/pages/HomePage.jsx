import EventCard from "../components/EventCard";

const events = [
{
    title: "Christmas Party 1",
    description: "A christmas party in 2026",
    // image: "https://plus.unsplash.com/premium_photo-1664474653221-8412b8dfca3e?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
},
{
    title: "Christmas Party 2",
    description: "A christmas party in 2026",
    // image: "https://plus.unsplash.com/premium_photo-1664474653221-8412b8dfca3e?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
},
{
    title: "Christmas Party 3",
    description: "A christmas party in 2026",
    // image: "https://plus.unsplash.com/premium_photo-1664474653221-8412b8dfca3e?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
}
]


function HomePage() {
    return ( 
    <div className="d-flex flex-row gap-2">
      {events.map(event => <EventCard event={event}/>)}
    </div>

     );
}

export default HomePage;